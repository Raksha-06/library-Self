class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
    // queryString-->req.query
  }

  filter() {
    // eslint-disable-next-line node/no-unsupported-features/es-syntax
    const queryObj = { ...this.queryString }; ///not using {..} will not create copy insted modify original...
    const excludedFeilds = ["page", "sort", "limit", "fields"];
    excludedFeilds.forEach((el) => delete queryObj[el]);

    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);
    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      //console.log(req.query.sort);
      const sortby = this.queryString.sort.split(",").join(" ");
      //console.log(sortby);
      this.query = this.query.sort(sortby); //in url sort=price, sort=-price-> desc
    } else {
      this.query = this.query.sort("-createdAt");
    }
    return this;
  }

  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(",").join(" ");
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select("-__v"); // Default selection if no fields specified
    }
    return this;
  }
}

module.exports = APIFeatures;
