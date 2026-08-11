import { portfolioData } from "../../utils/fackData/portfolioData"

const RecentProjects = () => {
    const handleImageClick = () => {
        // Open the Google Drive link when any image is clicked
        window.open("https://drive.google.com/file/d/1voiYYOFKBaAI6GXFURlZCTpbkQqmCHUA/view", "_blank");
    }

    return (
        <div className="recent-projects-area" id="portfolio">
            <div className="custom-icon"><img src="/images/shapes/work-scribble.png" alt="custom" /></div>
            <div className="container-fluid">
                <div className="row">
                    {
                        portfolioData.map(({id, img}) => {
                            return (
                                <div 
                                    style={{cursor: "pointer"}} 
                                    key={id} 
                                    className="col-md-3 col-6"
                                    onClick={handleImageClick}
                                >
                                    <div className="single-header-work-img">
                                        <img  style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                                objectPosition: "center"
                                            }} src={img} alt="img" />
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default RecentProjects