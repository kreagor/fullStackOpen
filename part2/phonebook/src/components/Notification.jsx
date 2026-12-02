export const Notification = ({ message }) => {
  if (message == null) {
    return null
  } else if (message.includes('added')) {
    return (
    <div className="added">
      {message}
    </div>
  )} else if (message.includes('removed')) {
    return (
    <div className="removed">
      {message}
    </div>
  )}
}