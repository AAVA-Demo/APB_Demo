(function(){
'use strict';
angular.module('spendingAnalytics').service('CategoryService',CategoryService);
function CategoryService(){
var vm=this;
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.getCategories=function(){
return categories;
};
vm.categorizeTransactions=function(transactions){
return transactions;
};
vm.recategorize=function(transactionId,newCategory){
if(categories.indexOf(newCategory)===-1){
throw new Error('Invalid category');
}
return true;
};
}
})();