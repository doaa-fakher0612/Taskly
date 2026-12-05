import Logo from "../../assets/Icon.svg"

export default function Header() {
  return (
    <header className="flex items-center p-10 bg-background-default">
      <div className="flex items-center gap-2">
        <img src={Logo} alt="Taskly Logo" />
        <h4 className="font-inter text-heading-h3 text-primary">
          Taskly
        </h4>
      </div>
    </header>
  )
}