import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcase} from 'react-icons/bs'
import './index.css'

const SimilarJobs = props => {
  const {similarJobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    rating,
    title,
    location,
  } = similarJobDetails

  return (
    <li>
      <div className="list-items-container">
        <div className="logo-container">
          <img
            src={companyLogoUrl}
            alt="similar job company logo"
            className="logo-img"
          />
          <div>
            <h1 className="title">{title}</h1>
            <div className="rating-container">
              <FaStar />
              <p className="text">{rating}</p>
            </div>
          </div>
        </div>

        <div>
          <h1>Description</h1>
          <p>{jobDescription}</p>
        </div>

        <div className="location-container">
          <MdLocationOn />
          <p className="text">{location}</p>
          <BsBriefcase />
          <p className="text">{employmentType}</p>
        </div>
      </div>
    </li>
  )
}
export default SimilarJobs
