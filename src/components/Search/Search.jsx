/* eslint-disable array-callback-return */
import React, { useState } from 'react'

import { ButtonSearch, DivForButtonSearch, DivForMainSearch, ImgSearch, SearchDiv, InputSearch, SpanSearchName, 
    SpanSearchNumber, SearchLi, SearchUl, SpanResultsSearch, DivSpanResultsSearch } from '../Styles/StylesForPhoneBook'

import SearcIcon from '../../assets/img/loupe.svg'

const Search = (props) => {
    const [searchTerm, setSearchTerm] = useState('')
    const [isVisible, setIsVisible] = useState(true)

    const handleChange = e => {
        setSearchTerm(e.target.value)
    }

    const toggleFormVisible = () => {
        setIsVisible(!isVisible)
        setSearchTerm('')
    }

    return (
        <DivForMainSearch><DivForButtonSearch>
            <ImgSearch src={SearcIcon} alt='loupa' />
            <ButtonSearch onClick={toggleFormVisible}>Поиск</ButtonSearch>
        </DivForButtonSearch>
            {!isVisible ? <> <SearchDiv>
                <InputSearch type='text' placeholder='Поиск...' value={searchTerm} onChange={handleChange} />
                <DivSpanResultsSearch>
                    <SpanResultsSearch>Результаты поиска</SpanResultsSearch>
                </DivSpanResultsSearch>
                <SearchUl>
                    {props.persons
                        .filter(item => {
                            if (searchTerm === '') {
                                return item
                            } else if (item.name.toLowerCase().includes(searchTerm.toLowerCase())) {
                                return item
                            } else if (item.phone.toLowerCase().includes(searchTerm.toLowerCase())) {
                                return item
                            }
                        })
                        .map((item, index) => (
                            <SearchLi onClick={() => {
                                props.history.push(`/phonebook/persons/${item.id}`)
                                setIsVisible(!isVisible)
                                setSearchTerm('')
                            }} key={index}>
                                <SpanSearchName>{item.name}</SpanSearchName> <br />
                                <SpanSearchNumber>{item.phone ? item.phone : '-'}</SpanSearchNumber>
                            </SearchLi>))
                    }
                </SearchUl>
            </SearchDiv></>
                :
                null}

        </DivForMainSearch>
    )
}

export default Search