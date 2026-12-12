(function(){
'use strict';
angular.module('cardManagementModule').filter('transactionFilter',[function(){
return function(transactions,searchText){
if(!searchText){return transactions;}
var lowerSearch=searchText.toLowerCase();
return transactions.filter(function(txn){
return(txn.merchant&&txn.merchant.toLowerCase().indexOf(lowerSearch)!==-1)||(txn.category&&txn.category.toLowerCase().indexOf(lowerSearch)!==-1)||(txn.status&&txn.status.toLowerCase().indexOf(lowerSearch)!==-1);
});
};
}]);
})();