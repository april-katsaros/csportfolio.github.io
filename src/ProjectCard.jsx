import Tag from './Tag'

function ProjectCard({title, description, tagList, image, link}) {
    const tags = tagList.map(tag => {
        return (
            <Tag text={tag}></Tag>
        );
    });
    return (
        <section className="grid grid-flow-col grid-rows-6 grid-cols-3 bg-slate-800 rounded-2xl flex h-128 max-w-128 min-w-128 drop-shadow-xl/50 my-12">
            <div className="col-start-1 col-span-3 bg-slate-950 rounded-t-2xl">
                <h2 className="text-4xl ml-4 mt-8 font-semibold">{title}</h2>
            </div>
            <div className="row-start-2 row-span-3 col-start-1 col-span-3">
                <img src={image} alt={title} className="w-full h-full object-cover"/>
            </div>
            <div className="row-start-5 row-span-1 col-start-1 col-span-3">
                <p className="mx-4 my-2 ">{description}</p>
            </div>
            <div className="row-start-6 col-start-1 col-span-2 flex flex-row flex-wrap">
                {tags}
            </div>
            <div className="row-start-6 col-start-3 justify-self-center self-center">
                <a href={link} className="p-4 bg-slate-950 text-white rounded-xl">Check it out! &#8599;</a>
            </div>
        </section>
    );
}

export default ProjectCard;