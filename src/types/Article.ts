export interface ArticleDataFormat {
    id: number
    image_url : string
    title : string
    summary : string
    url : string
}


export interface ResponseDataFormat {
    count : number
    next : string | null
    previous : null | string 
    results : ArticleDataFormat[]
}