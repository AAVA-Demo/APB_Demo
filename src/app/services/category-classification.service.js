(function(){
'use strict';
angular.module('creditCardApp').service('CategoryClassificationService',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.getCategories=function(){
return categories;
};
this.validateCategories=function(transactions){
return transactions.filter(function(t){
return categories.indexOf(t.category)!==-1;
});
};
this.groupByCategory=function(transactions){
var grouped={};
transactions.forEach(function(t){
if(!grouped[t.category]){
groupe[t.category]=[];
}
grouped[t.category].push(t);
});
return grouped;
};
}]);
})();