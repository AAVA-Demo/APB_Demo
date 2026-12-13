(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('CategorizationService',[function(){
const svc=this;
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
svc.getCategories=function(){
return categories;
};
svc.validateCategory=function(category){
return categories.indexOf(category)>-1;
};
}]);
})();