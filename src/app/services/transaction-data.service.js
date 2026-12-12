(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var apiBase='/api/users';
this.fetchTransactions=function(userId){
var url=apiBase+'/'+userId+'/transactions';
return $http.get(url,{headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){
return res.data.map(function(t){
return{
transactionId:t.transactionId,
cardId:t.cardId,
amount:t.amount,
category:t.category,
date:new Date(t.date),
merchantName:t.merchantName
};
});
},function(err){
return $q.reject(err);
});
};
}]);
})();