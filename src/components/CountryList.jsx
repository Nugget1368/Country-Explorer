import { Link } from 'react-router-dom'
// import styles from './CountryList.module.css'

const CountryList = ({countries}) => {
    return (
        <ul className="row">
            {
                countries && countries.map((country) => (
                    <li className="card" key={country.names.common}>
                        <Link to={`/Country-Explorer/countries/${country.names.common}`}>
                        {
                            country.flag?.url_png ? <img src={country.flag.url_png} alt={country.flag.description} /> : <img src="https://placehold.co/600x400" alt="Flag not found." />
                        }
                        <h4>{country.names?.common}</h4></Link>
                    </li>))
            }

        </ul>
    )
}

export default CountryList