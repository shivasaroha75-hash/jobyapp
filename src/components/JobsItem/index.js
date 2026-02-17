import {IoMdStar} from 'react-icons/io'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {Link} from 'react-router-dom'
import './index.css'

const JobsItem = props => {
  const {jobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    id,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobDetails
  return (
    <Link to={`/jobs/${id}`} className="card-link">
      <li className="job-list-items">
        <div className="job-item-container">
          <img
            className="company-logo-img"
            alt="company logo"
            src={companyLogoUrl}
          />
          <div className="icon-title-container">
            <p>{title}</p>
            <div className="icon-rating-container">
              <IoMdStar className="star-icon" />
              <p>{rating}</p>
            </div>
          </div>
        </div>
        <div className="loaction-package-coontainer">
          <div className="location-type-container">
            <div className="icon-container">
              <MdLocationOn className="icon" />
              <p>{location}</p>
            </div>
            <div className="icon-container">
              <BsBriefcaseFill className="icon" />
              <p>{employmentType}</p>
            </div>
          </div>
          <div>
            <p>{packagePerAnnum}</p>
          </div>
        </div>
        <hr />
        <h1>Description</h1>
        <p>{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobsItem
