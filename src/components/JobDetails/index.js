import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {IoMdStar} from 'react-icons/io'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FaExternalLinkAlt} from 'react-icons/fa'
import SimilarJobs from '../SimilarJobs'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobDetails extends Component {
  state = {
    jobItemData: {},
    apiStatus: apiStatusConstants.initial,
    similarJobList: [],
  }

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    const fetchData = await response.json()

    if (response.ok) {
      const updatedJobDetails = {
        companyLogoUrl: fetchData.job_details.company_logo_url,
        companyWebsiteUrl: fetchData.job_details.company_website_url,
        employmentType: fetchData.job_details.employment_type,
        jobDescription: fetchData.job_details.job_description,
        location: fetchData.job_details.location,
        rating: fetchData.job_details.rating,
        title: fetchData.job_details.title,
        packagePerAnnum: fetchData.job_details.package_per_annum,
        skills: fetchData.job_details.skills.map(eachSkill => ({
          imageUrl: eachSkill.image_url,
          name: eachSkill.name,
        })),
        lifeAtCompany: {
          description: fetchData.job_details.life_at_company.description,
          imageUrl: fetchData.job_details.life_at_company.image_url,
        },
      }
      console.log('ajay', updatedJobDetails)
      const similarJobs = fetchData.similar_jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      console.log(updatedJobDetails)
      this.setState({
        jobItemData: updatedJobDetails,
        similarJobList: similarJobs,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccess = () => {
    const {jobItemData, similarJobList} = this.state
    return (
      <div className="container-job-details">
        <div className="job-details-container">
          <div className="job-item-container">
            <img
              className="company-logo-img"
              alt="job details company logo"
              src={jobItemData.companyLogoUrl}
            />
            <div className="icon-title-container">
              <p>{jobItemData.title}</p>
              <div className="icon-rating-container">
                <IoMdStar className="star-icon" />
                <p>{jobItemData.rating}</p>
              </div>
            </div>
          </div>
          <div className="loaction-package-coontainer">
            <div className="location-type-container">
              <div className="icon-container">
                <MdLocationOn className="icon" />
                <p>{jobItemData.location}</p>
              </div>
              <div className="icon-container">
                <BsBriefcaseFill className="icon" />
                <p>{jobItemData.employmentType}</p>
              </div>
            </div>
            <div>
              <p>{jobItemData.packagePerAnnum}</p>
            </div>
          </div>
          <hr />

          <div className="website-link">
            <h1 className="job-description1">Description</h1>
            <a
              className="website-link2"
              href={jobItemData.companyWebsiteUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="website">Visit</span>
              <FaExternalLinkAlt />
            </a>
          </div>
          <p>{jobItemData.jobDescription}</p>
          <h1 className="skill-heading">Skills</h1>
          <ul className="skill-container">
            {jobItemData.skills.map(each => (
              <li key={each.id} className="skill-card ">
                <img alt={each.name} src={each.imageUrl} />
                <p>{each.name}</p>
              </li>
            ))}
          </ul>
          <h1 className="life-heading">Life at Company</h1>
          <div className="company-container">
            <p className="job-description">
              {jobItemData.lifeAtCompany.description}
            </p>
            <img
              className="company"
              src={jobItemData.lifeAtCompany.imageUrl}
              alt="life at company"
            />
          </div>
        </div>
        <div className="similar-container">
          <h1 className="similar-products-heading">Similar Jobs</h1>
          <ul className="similar-products-list">
            {similarJobList.map(eachJob => (
              <SimilarJobs similarJobDetails={eachJob} key={eachJob.id} />
            ))}
          </ul>
        </div>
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
      <p>We cannot seem to find the page you are looking for.</p>
      <div>
        <button onClick={this.getData} type="button">
          Retry
        </button>
      </div>
    </div>
  )

  renderJobDetalis = () => {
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
    return <div>{this.renderJobDetalis()}</div>
  }
}
export default JobDetails
