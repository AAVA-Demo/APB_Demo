(function(){
'use strict';
angular.module('spendingAnalytics').filter('categoryFilter',[function(){
return function(transactions,category){
if(!category){
return transactions;
}
return transactions.filter(function(txn){
return txn.category===category;
});
};
}]);
})();