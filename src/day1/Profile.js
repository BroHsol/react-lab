import "./props.css";

const Profile = ({name,job,idx})=>{
  return (
    <div className="profile">
      <img src={`./images/img-0${idx}.png`} alt={`사진${idx}`} />
      <h2>{name}</h2>
      <p>{job}</p>
    </div>
  );
};
export default Profile;