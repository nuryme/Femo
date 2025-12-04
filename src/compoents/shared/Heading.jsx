export default function Heading({sub_title, title}) {
    return (
        <div>          
            <p className="">{sub_title}</p>
            <h2 className="sectionHeading">{title}</h2>
            <div className="icon_div relative inline-block min-w-[150px] mb-12">
                <i className="fa-brands fa-pagelines  text-[30px] text-primaryColor"></i>
            </div>
        </div>
    )
}
