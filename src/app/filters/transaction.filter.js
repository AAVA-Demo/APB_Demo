(function(){
'use strict';
angular.module('transactionManagement').filter('transactionFilter',[function(){
return function(transactions,filters){
if(!transactions||!filters)return transactions;
return transactions.filter(function(txn){
let match=true;
if(filters.merchant&&txn.merchantName.toLowerCase().indexOf(filters.merchant.toLowerCase())===-1){
match=false;
}
if(filters.category&&txn.category!==filters.category){
match=false;
}
if(filters.startDate&&new Date(txn.transactionDate)<new Date(filters.startDate)){
match=false;
}
if(filters.endDate&&new Date(txn.transactionDate)>new Date(filters.endDate)){
match=false;
}
if(filters.minAmount&&txn.amount<parseFloat(filters.minAmount)){
match=false;
}
if(filters.maxAmount&&txn.amount>parseFloat(filters.maxAmount)){
match=false;
}
return match;
});
};
}]);
})();