$(document).ready(() => {
    render_projects('featured');
})


let render_projects = (slug) => {
    let projects_area = $('.projects-wrapper');

    $('.white-button').removeClass('white-button-hover');
    $(`#${slug}`).addClass('white-button-hover');

    let projects_obj = [
        {
            image: 'assets/images/bim.jpg',
            link: 'https://tony7078.github.io/Parameter-preserving-Real-time-BIM-Rendering-via-Direct-GPU-Ray-Tracing/',
            title: 'Real-time BIM Rendering via Direct GPU Ray Tracing',
            paper: 'https://doi.org/10.1002/cav.70159',
            demo: false,
            technologies: ['C++', 'CUDA', 'OptiX'],
            description: "Renders large building models directly from their parametric shapes, with no mesh conversion (CAVW 2026)",
            categories: ['featured', 'research', 'cuda', 'optix']
        },
        {
            image: 'assets/images/geometry-compression.jpg',
            link: 'https://tony7078.github.io/Parameter-preserving-Real-time-BIM-Rendering-via-Direct-GPU-Ray-Tracing/',
            title: 'Parametric Geometry Compression',
            paper: 'https://doi.org/10.1002/cav.70159',
            demo: false,
            technologies: ['C#', '.NET'],
            description: "Stores surface parameters instead of triangles and each repeated shape only once. A 4.9 GB FBX scene becomes 153 MB, 32x smaller",
            categories: ['featured', 'research']
        },
        {
            image: 'assets/images/webgpu-campus.jpg',
            link: 'assets/videos/twinrender-demo.mp4',
            title: 'TwinRender: WebGPU Renderer',
            browser: true,
            demo: 'assets/videos/twinrender-demo.mp4',
            technologies: ['TypeScript', 'WebGPU'],
            description: "Real-time path tracer for large building models that runs in the browser",
            categories: ['featured', 'research', 'webgpu']
        },
        {
            image: 'assets/images/cuda.jpg',
            link: 'https://github.com/imhyuk98/rayTracing_CUDA',
            title: 'CUDA Ray Tracer',
            demo: false,
            technologies: ['C++', 'CUDA'],
            description: "Monte Carlo ray tracer ported from CPU to GPU, with diffuse, metal and glass materials",
            categories: ['featured', 'research', 'cuda']
        },
    ]

    let projects = [];
    if(slug == 'all') {
        projects = projects_obj.map(project_mapper);
    } 
    else {
        projects = projects_obj.filter(project => project.categories.includes(slug)).map(project_mapper);
    }
    projects_area.hide().html(projects).fadeIn();
}

let project_mapper = project => {
    return `
        <div class="wrapper">
                
            <div class="card radius shadowDepth1">

                ${project.image ? 
                    `<div class="card__image border-tlr-radius">
                        ${project.browser ? `<div class="browser-bar"><i></i><i></i><i></i><span><b class="fas fa-globe"></b>${project.title}</span></div>` : ''}
                        <a href="${project.link}">
                            <img src="${project.image}" alt="image" id="project-image" class="border-tlr-radius">
                        </a>
                    </div>`           
                : ''}

        
                <div class="card__content card__padding">
        
                    <article class="card__article">
                        <h2><a href="${project.link}">${project.title}</a></h2>
        
                        <p class="paragraph-text-normal">${project.description}</p> 
                    </article>

                                
                    <div class="card__meta">
                        ${project.technologies.map(tech =>
                            `<span class="project-technology paragraph-text-normal">${tech}</span>`
                        ).join('')}
                        ${project.paper ? `<a href="${project.paper}" class="project-technology project-paper"><b class="fas fa-file-alt"></b>Paper</a>` : ''}
                        ${project.demo ? `<a href="${project.demo}" class="project-technology project-paper"><b class="fas fa-play"></b>Demo</a>` : ''}
                    </div>

                </div>
            </div>
        </div>
    `
}

let selected = (slug) => {
    render_projects(slug);
}