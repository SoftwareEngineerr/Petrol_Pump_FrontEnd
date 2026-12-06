import React, { memo } from "react";
import { Helmet } from "react-helmet";

const PageContainerComponent = ({ title, description, children }) => {
  return (
    <div>
      <Helmet>
        {title && <title>{title}</title>}
        {description && (
          <meta name="description" content={description} />
        )}
      </Helmet>

      {children}
    </div>
  );
};

export default memo(PageContainerComponent);
