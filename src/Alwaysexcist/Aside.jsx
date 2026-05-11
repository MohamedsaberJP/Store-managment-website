import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse,  faUser,  faList,  faBoxOpen,  faChartLine,  faChartPie } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

export let Aside = ()=>{
    let links =[
        {name:"dashboard" , icon : faHouse },
        {name:"users" , icon : faUser },
        {name:"categories" , icon : faList },
        {name:"products" , icon : faBoxOpen },
        {name:"sales" , icon : faChartLine },
        {name:"reports" , icon : faChartPie },
    ]

    return(<div className="bg-sky-500 h-screen fixed w-20 flex gap-10 flex-col p-2 md:w-50 md:p-3">
    <div>
        <h2 className='text-xl md:text-2xl text-center font-semibold text-amber-400'>store system</h2>
    </div>

    <ul className="flex flex-col gap-5 duration-300 ease-in-out content-center">
        {links.map((e,i)=>{
            return <li key ={i}>
                <FontAwesomeIcon icon={e.icon} />
                <Link to={e.name == "dashboard" ? "/" : e.name} className='hidden md:inline-block' >{e.name}</Link>
            </li>
        })}
    </ul>
</div>)
}
