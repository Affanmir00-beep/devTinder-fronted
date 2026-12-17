import { useEffect, useState } from 'react'

const UserCard = ({ user, showActions = true }) => {
  const { firstname, lastname, age, gender, height, skills, photoUrl, photourl } = user
  const bio = user.bio ?? user.about
  const fallbackUrl = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80'
  const [imageUrl, setImageUrl] = useState(photoUrl || photourl)
  const initials = `${firstname?.[0] ?? ''}${lastname?.[0] ?? ''}`.toUpperCase()

  useEffect(() => {
    setImageUrl(photoUrl || photourl)
  }, [photoUrl, photourl])

  return (
    <article className="card w-full overflow-hidden border border-slate-200 bg-base-100 shadow-xl">
      <figure className="relative h-72 overflow-hidden bg-slate-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`${firstname ?? ''} ${lastname ?? ''}`.trim() || 'User profile'}
            referrerPolicy="no-referrer"
            onError={() => setImageUrl((currentUrl) => currentUrl === fallbackUrl ? undefined : fallbackUrl)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-indigo-100 via-white to-rose-100">
            <span className="grid size-28 place-items-center rounded-full bg-white text-4xl font-bold text-indigo-700 shadow-lg">
              {initials || '?'}
            </span>
          </div>
        )}
      </figure>

      <div className="card-body gap-4 p-6">
        <div>
          <h2 className="card-title text-2xl text-slate-950">
            {firstname} {lastname}
          </h2>
          {bio && <p className="mt-2 text-sm leading-relaxed text-slate-600">{bio}</p>}
        </div>

        <div className="flex flex-wrap gap-2 text-sm">
          {age && <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">Age {age}</span>}
          {gender && <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{gender}</span>}
          {height && <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{height}</span>}
        </div>

        {skills?.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-bold uppercase text-slate-500">Skills</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="rounded-md border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-sm font-medium text-indigo-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {showActions && (
          <div className="card-actions mt-2 grid grid-cols-2 gap-3">
            <button type="button" className="btn btn-ghost border-slate-200 text-slate-600">
              Ignore
            </button>
            <button type="button" className="btn border-indigo-600 bg-indigo-600 text-white hover:border-indigo-700 hover:bg-indigo-700">
              Send Request
            </button>
          </div>
        )}
      </div>
    </article>
  )
}

export default UserCard
