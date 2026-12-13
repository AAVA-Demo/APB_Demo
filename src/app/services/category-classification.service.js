(function(){
'use strict';
angular.module('creditCardApp').service('CategoryClassificationService',[function(){
var vm=this;
var validCategories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.validateCategories=function(transactions){
return transactions.filter(function(txn){
return validCategories.indexOf(txn.category)!==-1;
});
};
vm.getCategories=function(){
return validCategories;
};
}]);
})();