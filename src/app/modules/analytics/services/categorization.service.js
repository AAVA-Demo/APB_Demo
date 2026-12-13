(function(){
'use strict';
angular.module('spendingAnalytics').service('CategorizationService',[function(){
var vm=this;
var SPENDING_CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.categorizeTransaction=function(transaction){
if(!transaction.category||SPENDING_CATEGORIES.indexOf(transaction.category)===-1){
return'Miscellaneous';
}
return transaction.category;
};
vm.getCategories=function(){
return SPENDING_CATEGORIES;
};
}]);
})();