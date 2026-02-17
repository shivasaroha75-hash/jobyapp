import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {IoMdSearch} from 'react-icons/io'
import Header from '../Header'
import Profile from '../Profile'
import JobsItem from '../JobsItem'

import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  in_progress: 'IN_PROGRESS',
  failure: 'FAILURE',
  success: 'SUCCESS',
}

class Jobs extends Component {
  state = {
    jobsList: [],
    employmentType: [],
    minimumPackage: '',
    searchInput: '',
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    const {searchInput, minimumPackage, employmentType} = this.state
    this.setState({apiStatus: apiStatusConstants.in_progress})
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentType.join()}&minimum_package=${minimumPackage}&search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    if (response.ok) {
      const fetchData = await response.json()

      const updateJobs = fetchData.jobs.map(job => ({
        companyLogoUrl: job.company_logo_url,
        employmentType: job.employment_type,
        id: job.id,
        jobDescription: job.job_description,
        location: job.location,
        packagePerAnnum: job.package_per_annum,
        rating: job.rating,
        title: job.title,
      }))

      this.setState({
        jobsList: updateJobs,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccess = () => {
    const {jobsList} = this.state
    return (
      <div className="jobs">
        <ul className="jobs-list-container">
          {jobsList.map(eachJob => (
            <JobsItem jobDetails={eachJob} key={eachJob.id} />
          ))}
        </ul>
      </div>
    )
  }

  renderInProgress = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailure = () => (
    <div>
      <img
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png "
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <div>
        <button onClick={this.getJobs} type="button">
          Retry
        </button>
      </div>
    </div>
  )

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onChangeEmploymentType = event => {
    const {employmentType} = this.state
    const type = event.target.value
    let list = employmentType
    if (!list.includes(type)) {
      list = [...list, type]
    } else {
      list = list.filter(each => each !== type)
    }
    this.setState({employmentType: list}, this.getJobs)
  }

  onChangeSalary = event => {
    this.setState({minimumPackage: event.target.value}, this.getJobs)
  }

  onClickSearch = () => {
    this.getJobs()
  }

  renderJobsDetails = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccess()
      case apiStatusConstants.in_progress:
        return this.renderInProgress()
      case apiStatusConstants.failure:
        return this.renderFailure()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="job-container">
        <Header />
        <div className="container">
          <div className="job-card">
            <div>
              <Profile />
            </div>
            <hr className="line" />
            <h1 className="heading">Type of Employment</h1>
            <ul className="list">
              {employmentTypesList.map(each => (
                <li key={each.employmentTypeId} className="list-item">
                  <input
                    onChange={this.onChangeEmploymentType}
                    value={each.employmentTypeId}
                    id={each.employmentTypeId}
                    className="checkbox"
                    type="checkbox"
                  />
                  <label htmlFor={each.employmentTypeId}>{each.label}</label>
                </li>
              ))}
            </ul>
            <hr className="line" />
            <h1 className="heading">Salary Range</h1>
            <ul className="list">
              {salaryRangesList.map(each => (
                <li key={each.salaryRangeId}>
                  <input
                    onChange={this.onChangeSalary}
                    name="input"
                    id={each.salaryRangeId}
                    className="radio"
                    type="radio"
                    value={each.salaryRangeId}
                  />
                  <label htmlFor={each.salaryRangeId}>{each.label}</label>
                </li>
              ))}
            </ul>
          </div>
          <div className="job-details">
            <div className="search-icon-container">
              <input
                type="search"
                placeholder="Search"
                className="search-bar"
                onChange={this.onChangeSearchInput}
              />
              <button
                onClick={this.onClickSearch}
                className="search-btn"
                type="button"
                data-testid="searchButton"
              >
                <IoMdSearch />
              </button>
            </div>
            {this.renderJobsDetails()}
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
