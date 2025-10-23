import NavItem from "./NavItem"

const navItems = [
    {
        label: 'Why Cypress?',
        path: '/',
        dataTest: 'nav-1'
    },
    {
        label: 'Overview',
        path: '/overview',
        dataTest: 'nav-2'
    },
    {
        label: 'Fundamentals',
        path: '/fundamentals',
        dataTest: 'nav-3'
    },
    {
        label: 'Forms',
        path: '/forms',
        dataTest: 'nav-4'
    },
    {
        label: 'Examples',
        path: '/examples',
        dataTest: 'nav-5'
    },
    {
        label: 'Component',
        path: '/component',
        dataTest: 'nav-6'
    },
    {
        label: 'Best Practices',
        path: '/best-practices',
        dataTest: 'nav-7'
    },
]

export default function NavBar(){
    return (
        <ul className="nav-bar">
            {
                navItems.map((item)=> (
                    <NavItem key={item.label}
                        label={item.label}
                        path={item.path} 
                        dataTest = {item.dataTest}
                        />
                ))
            }
        </ul>
    )
}