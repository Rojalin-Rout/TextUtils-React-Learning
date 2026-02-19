function Alert({alert}) {
  // if (!alert) return null; // prevents empty alert box (Other way to write "alert &&(...)")

  // To capitalize the 'S' of 'success' alert.
  const capitalize = (word)=> {
    const lower = word.toLowerCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }
  
  return (
    alert &&(
      <div className={`alert alert-${alert.type} alert-dismissible fade show`} role="alert">
          <div className="text-start">
            <strong>{capitalize(alert.type)}</strong>: {alert.msg}
          </div>
      </div>
    )
  )
}

export default Alert