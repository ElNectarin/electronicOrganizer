import styled from 'styled-components'


export const AppWrapper = styled.div `
`

export const AppWrapperContent = styled.div `
`



export const WrapperForApp = styled.div`
display: flex;
height: calc(100vh - 100px);
width: calc(100vw - 30px);
box-shadow: 1px 2px 20px #f3f3f3;
border-radius: 10px;
border: 1px solid #f1f1f1;
font-size: 14px;
`

export const SidebarForApp = styled.div`
background: #f4f6f8;
min-width: 200px;
min-height: 530px;
border-right: 1px solid #f1f1f1;
padding: 60px 20px;
overflow: auto;
`

export const DivForAppItems = styled.div`
flex: 1;
padding: 60px;
overflow: auto;
background: #fff;
`

export const AddButtonListWrapper = styled.div`
`
export const AddListForm = styled(AddButtonListWrapper)`
width: 235px;
height: 150px;
background: #FFFFFF;
box-shadow: 0px 6px 10px rgba(0, 0, 0, 0.05);
border-radius: 10px;
padding: 18px;
position: relative;
top: -25px;
left: 10px;
`

export const CloseImgList = styled.img `
position: absolute;
right: -8px;
top: -8px;
cursor: pointer;
`

export const DivForInputFormList = styled.div `
`

export const DivForAddListButton = styled.div `
`


export const DivForBadge = styled.div`
&.colorss {
    margin-top:10px;
    display: flex;
    justify-content: space-between;
    .badge {
        width: 15px;
        height: 15px;
        cursor: pointer;
        border: 2px solid transparent;
        
        &.active {
            border: 2px solid #525252;
        }
    }
}
`

export const AppSidebarMenuUl = styled.ul`
margin-bottom: 30px;
`

export const AppSidebarMenuLi = styled.li`
display:  flex;
align-items: center;
cursor: pointer;
padding: 10px 12px;


span {
    flex: 1;
}

.badge {
    position: relative;
    left: 5px;
}

&.addButton {
    span {
        opacity: 0.4;
    }
    i {
        opacity: 0.4;
    }
    &:hover {
        span {
            opacity: 1;
        }
        i {
            opacity: 1;
        }
    }
}

&:hover {
    background: #ffffff;
}

&.active {
    background: #ffffff;
    box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.04);
    border-radius: 4px;
}
`

export const AppSidebarMenuIcon = styled.i`
display: inline-flex;
margin-right: 8px;
img {
    opacity: 0.6;
}
`

export const AppSidebarMenuMarkCircle = styled(AppSidebarMenuIcon)`
&.badge {
    display: inline-block;
    width:10px;
    height:10px;
    border-radius:30px;
    
    &--green {
        background-color: #42b883;
    }
    &--blue {
        background-color: #64c4ed;
    }
    &--grey {
        background-color: #c9d1d3;
    }
    &--red {
        background-color: #ff6464;
    }
    &--pink {
        background-color: #ffbbcc;
    }
    &--lime {
        background-color: #b6e68d;
    }
    &--purple {
        background-color: #c355f5;
    }
    &--black {
        background-color: #110133;
    }
}
`

export const AppSidebarMenuSpan = styled.span`
flex: 1;
text-overflow: ellipsis;
overflow: hidden;
width: 160px;
white-space: nowrap;
`

export const AppSidebarMenuImgRemove = styled.img`
opacity: 0;

&:hover  {
    opacity: 0.8;
}
`
export const ListImg = styled.img `

`

export const AddImg = styled.img `

`

export const AddListButton = styled.button`
background: #4dd599;
border-radius: 4px;
color: #fff;
border: 0;
padding: 10px 20px;
cursor: pointer;
font-size:14px;
margin-top: 15px;

&:hover {
    background: #4dd560;
}
&:active {
    background: #52802c;
}

&.AddDirect {
    width: 100%;
    margin-top: 10px;
}
&:disabled {
    background: #d8d8d8;
}
`

export const InputForm = styled.input`
    background: #ffffff;
    border: 1px solid #efefef;
    box-sizing: border-box;
    border-radius: 4px;
    padding: 8px 12px;
    width: 100%;
    font-size: 14px;
    &:focus {
        border-color: #dbdbdb;
    }
    margin-top: 5px;
`