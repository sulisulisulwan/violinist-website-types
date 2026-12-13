import { ParsedHTMLComponent } from "./sharedTypes"

export type BlogItemAPI = {
  id: number | null
  title: string
  dateCreated: string
  dateLastModified: string
  components: ParsedHTMLComponent[]
}

export type BlogItemMYSQL = {
  id: number
  title: string
  dateCreated: string
  dateLastModified: string
  components: string
}

export type IncomingBlogItemMYSQL = {
  id: number | null
  title: string
  components: string
}