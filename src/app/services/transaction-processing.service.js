(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionProcessingService',['$http','$q',function($http,$q){
const API_BASE='/api';
return{
getTransactions:function(userId,dateRange){
const deferred=$q.defer();
$http.get(`${API_BASE}/transactions`,{params:{userId:userId,dateRange:dateRange}}).then(function(response){
const transactions=(response.data||[]).map(t=>({
transactionId:t.transactionId,
cardId:t.cardId,
transactionDate:new Date(t.transactionDate),
merchantName:t.merchantName,
amount:t.amount,
currency:t.currency||'USD',
category:t.category||'Miscellaneous',
description:t.description,
status:t.status
}));
deferred.resolve(transactions);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();