function Header({ title, description, totalCards, remaining }) {
  return (
    <div className="header">
      <h1>{title}</h1>
      <p>{description}</p>
      <p className="count">{remaining} of {totalCards} cards left</p>
    </div>
  )
}

export default Header