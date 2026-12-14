export type MediaData = {
  photos: PhotoDataAPI[]
  videos: VideoDataAPI[]
  audio: AudioTrackDataAPI[]
  playlists: PlaylistItemAPI[]
}

export type IncomingPlaylistItemAPI = {
  id: number | null
  name: string
  playlistTracks: IncomingPlaylistTrackAPI[]
}

export type PlaylistItemAPI = {
  id: number
  name: string
  playlistTracks: PlaylistTrackAPI[]
}


export type PlaylistItemMYSQL = {
  id: number
  name: string
}

export type IncomingPlaylistTrackAPI = { 
  id: number | null, 
  audioTrackId: number, 
  playlistId: number | null
}

export type PlaylistTrackAPI = { 
  id: number, 
  audioTrackId: number, 
  playlistId: number 
}

export type PlaylistTrackMYSQL = { 
  id: number, 
  audioTrackId: number, 
  playlistId: number 
  position: number
}

export type IncomingPhotoDataAPI = {
  id: number | null,
  src: string,
  croppedSrc: string,
  originalFileName: string,
  originalCroppedFileName: string,
}

export type PhotoDataAPI = {
  id: number,
  src: string,
  croppedSrc: string,
  originalFileName: string,
  originalCroppedFileName: string,
}

export type PhotoDataMYSQL = {
  id: number,
  src: string,
  croppedSrc: string,
  photoCred: string
  originalFileName: string,
  originalCroppedFileName: string,
  type: string
  alt: string
}

export type IncomingPostVideoDataAPI = {
  id: number | null
  youtubeCode: string
  thumbnailUploadPath: {
    currPref: '' | 'saved' | 'defaultYT' | 'custom'
    defaultYT: string
    custom: string
    saved: string
  }
  caption: string
}

export type VideoDataAPI = {
  id: number
  youtubeCode: string
  thumbnail_id: number
  caption: string
}

export type VideoDataMYSQL = {
  id: number
  youtubeCode: string
  thumbnail_id: number
  caption: string
}

export type IncomingAudioTrackDataAPI = {
  id: number | null
  src: string
  author: string
  title: string
  originalFileName: string
}

export type AudioTrackDataAPI = {
  id: number
  src: string
  author: string
  title: string
  originalFileName: string
}

export type AudioTrackDataMYSQL = {
  id: number
  src: string
  author: string
  title: string
  originalFileName: string
}