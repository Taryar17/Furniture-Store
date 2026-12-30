import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model image
 *
 */
export type imageModel = runtime.Types.Result.DefaultSelection<Prisma.$imagePayload>;
export type AggregateImage = {
    _count: ImageCountAggregateOutputType | null;
    _avg: ImageAvgAggregateOutputType | null;
    _sum: ImageSumAggregateOutputType | null;
    _min: ImageMinAggregateOutputType | null;
    _max: ImageMaxAggregateOutputType | null;
};
export type ImageAvgAggregateOutputType = {
    id: number | null;
    productId: number | null;
};
export type ImageSumAggregateOutputType = {
    id: number | null;
    productId: number | null;
};
export type ImageMinAggregateOutputType = {
    id: number | null;
    path: string | null;
    productId: number | null;
};
export type ImageMaxAggregateOutputType = {
    id: number | null;
    path: string | null;
    productId: number | null;
};
export type ImageCountAggregateOutputType = {
    id: number;
    path: number;
    productId: number;
    _all: number;
};
export type ImageAvgAggregateInputType = {
    id?: true;
    productId?: true;
};
export type ImageSumAggregateInputType = {
    id?: true;
    productId?: true;
};
export type ImageMinAggregateInputType = {
    id?: true;
    path?: true;
    productId?: true;
};
export type ImageMaxAggregateInputType = {
    id?: true;
    path?: true;
    productId?: true;
};
export type ImageCountAggregateInputType = {
    id?: true;
    path?: true;
    productId?: true;
    _all?: true;
};
export type ImageAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which image to aggregate.
     */
    where?: Prisma.imageWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of images to fetch.
     */
    orderBy?: Prisma.imageOrderByWithRelationInput | Prisma.imageOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.imageWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` images from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` images.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned images
    **/
    _count?: true | ImageCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: ImageAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: ImageSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ImageMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ImageMaxAggregateInputType;
};
export type GetImageAggregateType<T extends ImageAggregateArgs> = {
    [P in keyof T & keyof AggregateImage]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateImage[P]> : Prisma.GetScalarType<T[P], AggregateImage[P]>;
};
export type imageGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.imageWhereInput;
    orderBy?: Prisma.imageOrderByWithAggregationInput | Prisma.imageOrderByWithAggregationInput[];
    by: Prisma.ImageScalarFieldEnum[] | Prisma.ImageScalarFieldEnum;
    having?: Prisma.imageScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ImageCountAggregateInputType | true;
    _avg?: ImageAvgAggregateInputType;
    _sum?: ImageSumAggregateInputType;
    _min?: ImageMinAggregateInputType;
    _max?: ImageMaxAggregateInputType;
};
export type ImageGroupByOutputType = {
    id: number;
    path: string;
    productId: number;
    _count: ImageCountAggregateOutputType | null;
    _avg: ImageAvgAggregateOutputType | null;
    _sum: ImageSumAggregateOutputType | null;
    _min: ImageMinAggregateOutputType | null;
    _max: ImageMaxAggregateOutputType | null;
};
export type GetImageGroupByPayload<T extends imageGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ImageGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ImageGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ImageGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ImageGroupByOutputType[P]>;
}>>;
export type imageWhereInput = {
    AND?: Prisma.imageWhereInput | Prisma.imageWhereInput[];
    OR?: Prisma.imageWhereInput[];
    NOT?: Prisma.imageWhereInput | Prisma.imageWhereInput[];
    id?: Prisma.IntFilter<"image"> | number;
    path?: Prisma.StringFilter<"image"> | string;
    productId?: Prisma.IntFilter<"image"> | number;
    product?: Prisma.XOR<Prisma.ProductScalarRelationFilter, Prisma.ProductWhereInput>;
};
export type imageOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    path?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    product?: Prisma.ProductOrderByWithRelationInput;
};
export type imageWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.imageWhereInput | Prisma.imageWhereInput[];
    OR?: Prisma.imageWhereInput[];
    NOT?: Prisma.imageWhereInput | Prisma.imageWhereInput[];
    path?: Prisma.StringFilter<"image"> | string;
    productId?: Prisma.IntFilter<"image"> | number;
    product?: Prisma.XOR<Prisma.ProductScalarRelationFilter, Prisma.ProductWhereInput>;
}, "id">;
export type imageOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    path?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    _count?: Prisma.imageCountOrderByAggregateInput;
    _avg?: Prisma.imageAvgOrderByAggregateInput;
    _max?: Prisma.imageMaxOrderByAggregateInput;
    _min?: Prisma.imageMinOrderByAggregateInput;
    _sum?: Prisma.imageSumOrderByAggregateInput;
};
export type imageScalarWhereWithAggregatesInput = {
    AND?: Prisma.imageScalarWhereWithAggregatesInput | Prisma.imageScalarWhereWithAggregatesInput[];
    OR?: Prisma.imageScalarWhereWithAggregatesInput[];
    NOT?: Prisma.imageScalarWhereWithAggregatesInput | Prisma.imageScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"image"> | number;
    path?: Prisma.StringWithAggregatesFilter<"image"> | string;
    productId?: Prisma.IntWithAggregatesFilter<"image"> | number;
};
export type imageCreateInput = {
    path: string;
    product: Prisma.ProductCreateNestedOneWithoutImagesInput;
};
export type imageUncheckedCreateInput = {
    id?: number;
    path: string;
    productId: number;
};
export type imageUpdateInput = {
    path?: Prisma.StringFieldUpdateOperationsInput | string;
    product?: Prisma.ProductUpdateOneRequiredWithoutImagesNestedInput;
};
export type imageUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    path?: Prisma.StringFieldUpdateOperationsInput | string;
    productId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type imageCreateManyInput = {
    id?: number;
    path: string;
    productId: number;
};
export type imageUpdateManyMutationInput = {
    path?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type imageUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    path?: Prisma.StringFieldUpdateOperationsInput | string;
    productId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ImageListRelationFilter = {
    every?: Prisma.imageWhereInput;
    some?: Prisma.imageWhereInput;
    none?: Prisma.imageWhereInput;
};
export type imageOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type imageCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    path?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
};
export type imageAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
};
export type imageMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    path?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
};
export type imageMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    path?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
};
export type imageSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
};
export type imageCreateNestedManyWithoutProductInput = {
    create?: Prisma.XOR<Prisma.imageCreateWithoutProductInput, Prisma.imageUncheckedCreateWithoutProductInput> | Prisma.imageCreateWithoutProductInput[] | Prisma.imageUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.imageCreateOrConnectWithoutProductInput | Prisma.imageCreateOrConnectWithoutProductInput[];
    createMany?: Prisma.imageCreateManyProductInputEnvelope;
    connect?: Prisma.imageWhereUniqueInput | Prisma.imageWhereUniqueInput[];
};
export type imageUncheckedCreateNestedManyWithoutProductInput = {
    create?: Prisma.XOR<Prisma.imageCreateWithoutProductInput, Prisma.imageUncheckedCreateWithoutProductInput> | Prisma.imageCreateWithoutProductInput[] | Prisma.imageUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.imageCreateOrConnectWithoutProductInput | Prisma.imageCreateOrConnectWithoutProductInput[];
    createMany?: Prisma.imageCreateManyProductInputEnvelope;
    connect?: Prisma.imageWhereUniqueInput | Prisma.imageWhereUniqueInput[];
};
export type imageUpdateManyWithoutProductNestedInput = {
    create?: Prisma.XOR<Prisma.imageCreateWithoutProductInput, Prisma.imageUncheckedCreateWithoutProductInput> | Prisma.imageCreateWithoutProductInput[] | Prisma.imageUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.imageCreateOrConnectWithoutProductInput | Prisma.imageCreateOrConnectWithoutProductInput[];
    upsert?: Prisma.imageUpsertWithWhereUniqueWithoutProductInput | Prisma.imageUpsertWithWhereUniqueWithoutProductInput[];
    createMany?: Prisma.imageCreateManyProductInputEnvelope;
    set?: Prisma.imageWhereUniqueInput | Prisma.imageWhereUniqueInput[];
    disconnect?: Prisma.imageWhereUniqueInput | Prisma.imageWhereUniqueInput[];
    delete?: Prisma.imageWhereUniqueInput | Prisma.imageWhereUniqueInput[];
    connect?: Prisma.imageWhereUniqueInput | Prisma.imageWhereUniqueInput[];
    update?: Prisma.imageUpdateWithWhereUniqueWithoutProductInput | Prisma.imageUpdateWithWhereUniqueWithoutProductInput[];
    updateMany?: Prisma.imageUpdateManyWithWhereWithoutProductInput | Prisma.imageUpdateManyWithWhereWithoutProductInput[];
    deleteMany?: Prisma.imageScalarWhereInput | Prisma.imageScalarWhereInput[];
};
export type imageUncheckedUpdateManyWithoutProductNestedInput = {
    create?: Prisma.XOR<Prisma.imageCreateWithoutProductInput, Prisma.imageUncheckedCreateWithoutProductInput> | Prisma.imageCreateWithoutProductInput[] | Prisma.imageUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.imageCreateOrConnectWithoutProductInput | Prisma.imageCreateOrConnectWithoutProductInput[];
    upsert?: Prisma.imageUpsertWithWhereUniqueWithoutProductInput | Prisma.imageUpsertWithWhereUniqueWithoutProductInput[];
    createMany?: Prisma.imageCreateManyProductInputEnvelope;
    set?: Prisma.imageWhereUniqueInput | Prisma.imageWhereUniqueInput[];
    disconnect?: Prisma.imageWhereUniqueInput | Prisma.imageWhereUniqueInput[];
    delete?: Prisma.imageWhereUniqueInput | Prisma.imageWhereUniqueInput[];
    connect?: Prisma.imageWhereUniqueInput | Prisma.imageWhereUniqueInput[];
    update?: Prisma.imageUpdateWithWhereUniqueWithoutProductInput | Prisma.imageUpdateWithWhereUniqueWithoutProductInput[];
    updateMany?: Prisma.imageUpdateManyWithWhereWithoutProductInput | Prisma.imageUpdateManyWithWhereWithoutProductInput[];
    deleteMany?: Prisma.imageScalarWhereInput | Prisma.imageScalarWhereInput[];
};
export type imageCreateWithoutProductInput = {
    path: string;
};
export type imageUncheckedCreateWithoutProductInput = {
    id?: number;
    path: string;
};
export type imageCreateOrConnectWithoutProductInput = {
    where: Prisma.imageWhereUniqueInput;
    create: Prisma.XOR<Prisma.imageCreateWithoutProductInput, Prisma.imageUncheckedCreateWithoutProductInput>;
};
export type imageCreateManyProductInputEnvelope = {
    data: Prisma.imageCreateManyProductInput | Prisma.imageCreateManyProductInput[];
    skipDuplicates?: boolean;
};
export type imageUpsertWithWhereUniqueWithoutProductInput = {
    where: Prisma.imageWhereUniqueInput;
    update: Prisma.XOR<Prisma.imageUpdateWithoutProductInput, Prisma.imageUncheckedUpdateWithoutProductInput>;
    create: Prisma.XOR<Prisma.imageCreateWithoutProductInput, Prisma.imageUncheckedCreateWithoutProductInput>;
};
export type imageUpdateWithWhereUniqueWithoutProductInput = {
    where: Prisma.imageWhereUniqueInput;
    data: Prisma.XOR<Prisma.imageUpdateWithoutProductInput, Prisma.imageUncheckedUpdateWithoutProductInput>;
};
export type imageUpdateManyWithWhereWithoutProductInput = {
    where: Prisma.imageScalarWhereInput;
    data: Prisma.XOR<Prisma.imageUpdateManyMutationInput, Prisma.imageUncheckedUpdateManyWithoutProductInput>;
};
export type imageScalarWhereInput = {
    AND?: Prisma.imageScalarWhereInput | Prisma.imageScalarWhereInput[];
    OR?: Prisma.imageScalarWhereInput[];
    NOT?: Prisma.imageScalarWhereInput | Prisma.imageScalarWhereInput[];
    id?: Prisma.IntFilter<"image"> | number;
    path?: Prisma.StringFilter<"image"> | string;
    productId?: Prisma.IntFilter<"image"> | number;
};
export type imageCreateManyProductInput = {
    id?: number;
    path: string;
};
export type imageUpdateWithoutProductInput = {
    path?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type imageUncheckedUpdateWithoutProductInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    path?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type imageUncheckedUpdateManyWithoutProductInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    path?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type imageSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    path?: boolean;
    productId?: boolean;
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["image"]>;
export type imageSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    path?: boolean;
    productId?: boolean;
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["image"]>;
export type imageSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    path?: boolean;
    productId?: boolean;
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["image"]>;
export type imageSelectScalar = {
    id?: boolean;
    path?: boolean;
    productId?: boolean;
};
export type imageOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "path" | "productId", ExtArgs["result"]["image"]>;
export type imageInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
};
export type imageIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
};
export type imageIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
};
export type $imagePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "image";
    objects: {
        product: Prisma.$ProductPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        path: string;
        productId: number;
    }, ExtArgs["result"]["image"]>;
    composites: {};
};
export type imageGetPayload<S extends boolean | null | undefined | imageDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$imagePayload, S>;
export type imageCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<imageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ImageCountAggregateInputType | true;
};
export interface imageDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['image'];
        meta: {
            name: 'image';
        };
    };
    /**
     * Find zero or one Image that matches the filter.
     * @param {imageFindUniqueArgs} args - Arguments to find a Image
     * @example
     * // Get one Image
     * const image = await prisma.image.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends imageFindUniqueArgs>(args: Prisma.SelectSubset<T, imageFindUniqueArgs<ExtArgs>>): Prisma.Prisma__imageClient<runtime.Types.Result.GetResult<Prisma.$imagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Image that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {imageFindUniqueOrThrowArgs} args - Arguments to find a Image
     * @example
     * // Get one Image
     * const image = await prisma.image.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends imageFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, imageFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__imageClient<runtime.Types.Result.GetResult<Prisma.$imagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Image that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {imageFindFirstArgs} args - Arguments to find a Image
     * @example
     * // Get one Image
     * const image = await prisma.image.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends imageFindFirstArgs>(args?: Prisma.SelectSubset<T, imageFindFirstArgs<ExtArgs>>): Prisma.Prisma__imageClient<runtime.Types.Result.GetResult<Prisma.$imagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Image that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {imageFindFirstOrThrowArgs} args - Arguments to find a Image
     * @example
     * // Get one Image
     * const image = await prisma.image.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends imageFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, imageFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__imageClient<runtime.Types.Result.GetResult<Prisma.$imagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Images that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {imageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Images
     * const images = await prisma.image.findMany()
     *
     * // Get first 10 Images
     * const images = await prisma.image.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const imageWithIdOnly = await prisma.image.findMany({ select: { id: true } })
     *
     */
    findMany<T extends imageFindManyArgs>(args?: Prisma.SelectSubset<T, imageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$imagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Image.
     * @param {imageCreateArgs} args - Arguments to create a Image.
     * @example
     * // Create one Image
     * const Image = await prisma.image.create({
     *   data: {
     *     // ... data to create a Image
     *   }
     * })
     *
     */
    create<T extends imageCreateArgs>(args: Prisma.SelectSubset<T, imageCreateArgs<ExtArgs>>): Prisma.Prisma__imageClient<runtime.Types.Result.GetResult<Prisma.$imagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Images.
     * @param {imageCreateManyArgs} args - Arguments to create many Images.
     * @example
     * // Create many Images
     * const image = await prisma.image.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends imageCreateManyArgs>(args?: Prisma.SelectSubset<T, imageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Images and returns the data saved in the database.
     * @param {imageCreateManyAndReturnArgs} args - Arguments to create many Images.
     * @example
     * // Create many Images
     * const image = await prisma.image.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Images and only return the `id`
     * const imageWithIdOnly = await prisma.image.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends imageCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, imageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$imagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Image.
     * @param {imageDeleteArgs} args - Arguments to delete one Image.
     * @example
     * // Delete one Image
     * const Image = await prisma.image.delete({
     *   where: {
     *     // ... filter to delete one Image
     *   }
     * })
     *
     */
    delete<T extends imageDeleteArgs>(args: Prisma.SelectSubset<T, imageDeleteArgs<ExtArgs>>): Prisma.Prisma__imageClient<runtime.Types.Result.GetResult<Prisma.$imagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Image.
     * @param {imageUpdateArgs} args - Arguments to update one Image.
     * @example
     * // Update one Image
     * const image = await prisma.image.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends imageUpdateArgs>(args: Prisma.SelectSubset<T, imageUpdateArgs<ExtArgs>>): Prisma.Prisma__imageClient<runtime.Types.Result.GetResult<Prisma.$imagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Images.
     * @param {imageDeleteManyArgs} args - Arguments to filter Images to delete.
     * @example
     * // Delete a few Images
     * const { count } = await prisma.image.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends imageDeleteManyArgs>(args?: Prisma.SelectSubset<T, imageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Images.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {imageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Images
     * const image = await prisma.image.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends imageUpdateManyArgs>(args: Prisma.SelectSubset<T, imageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Images and returns the data updated in the database.
     * @param {imageUpdateManyAndReturnArgs} args - Arguments to update many Images.
     * @example
     * // Update many Images
     * const image = await prisma.image.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Images and only return the `id`
     * const imageWithIdOnly = await prisma.image.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends imageUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, imageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$imagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Image.
     * @param {imageUpsertArgs} args - Arguments to update or create a Image.
     * @example
     * // Update or create a Image
     * const image = await prisma.image.upsert({
     *   create: {
     *     // ... data to create a Image
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Image we want to update
     *   }
     * })
     */
    upsert<T extends imageUpsertArgs>(args: Prisma.SelectSubset<T, imageUpsertArgs<ExtArgs>>): Prisma.Prisma__imageClient<runtime.Types.Result.GetResult<Prisma.$imagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Images.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {imageCountArgs} args - Arguments to filter Images to count.
     * @example
     * // Count the number of Images
     * const count = await prisma.image.count({
     *   where: {
     *     // ... the filter for the Images we want to count
     *   }
     * })
    **/
    count<T extends imageCountArgs>(args?: Prisma.Subset<T, imageCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ImageCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Image.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ImageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ImageAggregateArgs>(args: Prisma.Subset<T, ImageAggregateArgs>): Prisma.PrismaPromise<GetImageAggregateType<T>>;
    /**
     * Group by Image.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {imageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends imageGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: imageGroupByArgs['orderBy'];
    } : {
        orderBy?: imageGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, imageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetImageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the image model
     */
    readonly fields: imageFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for image.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__imageClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    product<T extends Prisma.ProductDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProductDefaultArgs<ExtArgs>>): Prisma.Prisma__ProductClient<runtime.Types.Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the image model
 */
export interface imageFieldRefs {
    readonly id: Prisma.FieldRef<"image", 'Int'>;
    readonly path: Prisma.FieldRef<"image", 'String'>;
    readonly productId: Prisma.FieldRef<"image", 'Int'>;
}
/**
 * image findUnique
 */
export type imageFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageInclude<ExtArgs> | null;
    /**
     * Filter, which image to fetch.
     */
    where: Prisma.imageWhereUniqueInput;
};
/**
 * image findUniqueOrThrow
 */
export type imageFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageInclude<ExtArgs> | null;
    /**
     * Filter, which image to fetch.
     */
    where: Prisma.imageWhereUniqueInput;
};
/**
 * image findFirst
 */
export type imageFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageInclude<ExtArgs> | null;
    /**
     * Filter, which image to fetch.
     */
    where?: Prisma.imageWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of images to fetch.
     */
    orderBy?: Prisma.imageOrderByWithRelationInput | Prisma.imageOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for images.
     */
    cursor?: Prisma.imageWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` images from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` images.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of images.
     */
    distinct?: Prisma.ImageScalarFieldEnum | Prisma.ImageScalarFieldEnum[];
};
/**
 * image findFirstOrThrow
 */
export type imageFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageInclude<ExtArgs> | null;
    /**
     * Filter, which image to fetch.
     */
    where?: Prisma.imageWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of images to fetch.
     */
    orderBy?: Prisma.imageOrderByWithRelationInput | Prisma.imageOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for images.
     */
    cursor?: Prisma.imageWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` images from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` images.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of images.
     */
    distinct?: Prisma.ImageScalarFieldEnum | Prisma.ImageScalarFieldEnum[];
};
/**
 * image findMany
 */
export type imageFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageInclude<ExtArgs> | null;
    /**
     * Filter, which images to fetch.
     */
    where?: Prisma.imageWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of images to fetch.
     */
    orderBy?: Prisma.imageOrderByWithRelationInput | Prisma.imageOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing images.
     */
    cursor?: Prisma.imageWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` images from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` images.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of images.
     */
    distinct?: Prisma.ImageScalarFieldEnum | Prisma.ImageScalarFieldEnum[];
};
/**
 * image create
 */
export type imageCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageInclude<ExtArgs> | null;
    /**
     * The data needed to create a image.
     */
    data: Prisma.XOR<Prisma.imageCreateInput, Prisma.imageUncheckedCreateInput>;
};
/**
 * image createMany
 */
export type imageCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many images.
     */
    data: Prisma.imageCreateManyInput | Prisma.imageCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * image createManyAndReturn
 */
export type imageCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * The data used to create many images.
     */
    data: Prisma.imageCreateManyInput | Prisma.imageCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * image update
 */
export type imageUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageInclude<ExtArgs> | null;
    /**
     * The data needed to update a image.
     */
    data: Prisma.XOR<Prisma.imageUpdateInput, Prisma.imageUncheckedUpdateInput>;
    /**
     * Choose, which image to update.
     */
    where: Prisma.imageWhereUniqueInput;
};
/**
 * image updateMany
 */
export type imageUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update images.
     */
    data: Prisma.XOR<Prisma.imageUpdateManyMutationInput, Prisma.imageUncheckedUpdateManyInput>;
    /**
     * Filter which images to update
     */
    where?: Prisma.imageWhereInput;
    /**
     * Limit how many images to update.
     */
    limit?: number;
};
/**
 * image updateManyAndReturn
 */
export type imageUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * The data used to update images.
     */
    data: Prisma.XOR<Prisma.imageUpdateManyMutationInput, Prisma.imageUncheckedUpdateManyInput>;
    /**
     * Filter which images to update
     */
    where?: Prisma.imageWhereInput;
    /**
     * Limit how many images to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * image upsert
 */
export type imageUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageInclude<ExtArgs> | null;
    /**
     * The filter to search for the image to update in case it exists.
     */
    where: Prisma.imageWhereUniqueInput;
    /**
     * In case the image found by the `where` argument doesn't exist, create a new image with this data.
     */
    create: Prisma.XOR<Prisma.imageCreateInput, Prisma.imageUncheckedCreateInput>;
    /**
     * In case the image was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.imageUpdateInput, Prisma.imageUncheckedUpdateInput>;
};
/**
 * image delete
 */
export type imageDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageInclude<ExtArgs> | null;
    /**
     * Filter which image to delete.
     */
    where: Prisma.imageWhereUniqueInput;
};
/**
 * image deleteMany
 */
export type imageDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which images to delete
     */
    where?: Prisma.imageWhereInput;
    /**
     * Limit how many images to delete.
     */
    limit?: number;
};
/**
 * image without action
 */
export type imageDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the image
     */
    select?: Prisma.imageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the image
     */
    omit?: Prisma.imageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.imageInclude<ExtArgs> | null;
};
//# sourceMappingURL=image.d.ts.map