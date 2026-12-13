(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.getCategories=function(){return categories;};
this.validateCategories=function(transactions){
return transactions.map(function(t){
if(categories.indexOf(t.category)===-1)t.category='Miscellaneous';
return t;
});
};
}]);
})();