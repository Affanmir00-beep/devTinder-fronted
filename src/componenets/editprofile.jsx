import { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { BASE_URL } from '../utils/constants.js'
import { adduser } from '../utils/userslice.js'
import UserCard from './usercard.jsx'


const skillOptions = [
  'JavaScript',
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'HTML',
  'CSS',
  'TypeScript',
  'Python',
  'SQL',
  'Git',
]


const EditProfile = ({ user }) => {
  const dispatch = useDispatch()
  const [firstname, setFirstname] = useState(user.firstname ?? '')
  const [lastname, setLastname] = useState(user.lastname ?? '')
  const [age, setAge] = useState(user.age ?? '')
  const [gender, setGender] = useState(user.gender ?? '')
  const [height, setHeight] = useState(user.height ?? '')
  const [photourl, setPhotourl] = useState(user.photourl ?? user.photoUrl ?? '')
  const [about, setAbout] = useState(user.about ?? user.bio ?? '')
  const [skills, setSkills] = useState(Array.isArray(user.skills) ? user.skills : [])
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  

  const saveprofile = async () => {
    setError(null)
    setSuccess(null)

    try {
      const res = await axios.patch(
        `${BASE_URL}/profile/edit`,
        {
          firstname,
          lastname,
          age: age === '' ? undefined : Number(age),
          gender,
          height,
          photourl,
          about,
          skills,
        },
        { withCredentials: true },
      )
      const savedUser = res.data?.user ?? res.data?.data ?? {
        ...user,
        firstname,
        lastname,
        age,
        gender,
        height,
        photourl,
        about,
        skills,
      }
      dispatch(adduser(savedUser))
      setSuccess(res.data?.message || 'Profile saved successfully.')
    } catch (err) {
      if (err.response?.status === 400) {
        setError(err.response.data?.message || 'Please check your profile details and try again.')
      } else if (err.response?.status === 401) {
        setError('Your session has expired. Please sign in again.')
      } else {
        setError('We could not save your profile. Please try again later.')
      }
    }
  }

  const toggleSkill = (skill) => {
    setSkills((currentSkills) =>
      currentSkills.includes(skill)
        ? currentSkills.filter((selectedSkill) => selectedSkill !== skill)
        : [...currentSkills, skill],
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    saveprofile()
  }

  return (
    <main className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-6 bg-base-100 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <form
        onSubmit={handleSubmit}
        className="card w-full overflow-hidden border border-slate-200 bg-base-100 shadow-xl"
      >
          <div className="card-body gap-6 p-6 sm:p-8">
            <header className="border-b border-slate-200 pb-5">
              <p className="text-xs font-bold uppercase text-indigo-700">Your profile</p>
              <h1 className="card-title mt-1 text-2xl text-slate-950">Edit your details</h1>
            </header>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="form-control min-w-0 gap-2">
                <span className="text-sm font-semibold text-slate-700">First name</span>
                <input className="input input-bordered w-full bg-white" value={firstname} onChange={(event) => setFirstname(event.target.value)} placeholder="First name" />
              </label>
              <label className="form-control min-w-0 gap-2">
                <span className="text-sm font-semibold text-slate-700">Last name</span>
                <input className="input input-bordered w-full bg-white" value={lastname} onChange={(event) => setLastname(event.target.value)} placeholder="Last name" />
              </label>
              <label className="form-control min-w-0 gap-2">
                <span className="text-sm font-semibold text-slate-700">Age</span>
                <input className="input input-bordered w-full bg-white" type="number" min="18" value={age} onChange={(event) => setAge(event.target.value)} placeholder="Age" />
              </label>
              <label className="form-control min-w-0 gap-2">
                <span className="text-sm font-semibold text-slate-700">Gender</span>
                <select className="select select-bordered w-full bg-white" value={gender} onChange={(event) => setGender(event.target.value)}>
                  <option value="">Select</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                </select>
              </label>
              <label className="form-control min-w-0 gap-2">
                <span className="text-sm font-semibold text-slate-700">Height</span>
                <input className="input input-bordered w-full bg-white" value={height} onChange={(event) => setHeight(event.target.value)} placeholder={'e.g. 5\'8"'} />
              </label>
              <label className="form-control min-w-0 gap-2">
                <span className="text-sm font-semibold text-slate-700">Photo URL</span>
                <input className="input input-bordered w-full bg-white" type="url" value={photourl} onChange={(event) => setPhotourl(event.target.value)} placeholder="https://..." />
              </label>
            </div>

            <label className="form-control gap-2">
              <span className="text-sm font-semibold text-slate-700">About</span>
              <textarea className="textarea textarea-bordered min-h-24 w-full bg-white" value={about} onChange={(event) => setAbout(event.target.value)} placeholder="A little about you..." />
            </label>

            <fieldset className="form-control gap-3">
              <legend className="text-sm font-semibold text-slate-700">Skills</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {skillOptions.map((skill) => (
                  <label key={skill} className="flex min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-2 text-sm text-slate-700 hover:bg-slate-50">
                    <input
                      type="checkbox"
                      className="checkbox checkbox-sm checkbox-primary shrink-0"
                      checked={skills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                    />
                    <span className="truncate">{skill}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex justify-end border-t border-slate-200 pt-5">
              <button className="btn border-indigo-700 bg-indigo-700 px-6 text-white hover:border-indigo-800 hover:bg-indigo-800" type="submit">
                Save changes
              </button>
            </div>
            {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
            {success && <p role="status" className="text-sm text-emerald-700">{success}</p>}
          </div>
      </form>
      <UserCard user={{ firstname, lastname, age, gender, height, bio: about, photourl, skills }} />
    </main>
  )
}

export default EditProfile