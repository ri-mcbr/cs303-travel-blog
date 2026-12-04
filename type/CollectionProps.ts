// written by Chasen
export type CollectionProps = {
    _id: string;
    authorId: string;
    name: string;
    description: string;
    color: string;
    createdAt: string;
    updatedAt: string;
}

export type CollectionStateProps = CollectionProps & {
    isVisible: boolean;
}