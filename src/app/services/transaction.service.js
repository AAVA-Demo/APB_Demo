(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionService',['$http','$q','AuthenticationService',function($http,$q,AuthenticationService){
function getTransactions(page,size,filters){
var token=AuthenticationService.getToken();
var params={page:page||1,size:size||20};
if(filters){
angular.extend(params,filters);
}
return $http.get('/api/transactions',{params:params,headers:{Authorization:'Bearer '+token}}).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
}
function getTransactionById(id){
var token=AuthenticationService.getToken();
return $http.get('/api/transactions/'+id,{headers:{Authorization:'Bearer '+token}}).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
}
return{getTransactions:getTransactions,getTransactionById:getTransactionById};
}]);
})();