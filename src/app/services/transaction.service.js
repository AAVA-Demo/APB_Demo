(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
var vm=this;
var pageCache={};
vm.getTransactions=function(page,pageSize,cardId){
page=page||1;
pageSize=pageSize||50;
var cacheKey=page+'_'+pageSize+'_'+(cardId||'all');
if(pageCache[cacheKey]){
return $q.resolve(pageCache[cacheKey]);
}
var url='/api/transactions?page='+page+'&size='+pageSize;
if(cardId){
url+='&cardId='+cardId;
}
return $http.get(url).then(function(response){
pageCache[cacheKey]=response.data;
return response.data;
},function(error){
return $q.reject(error);
});
};
vm.getTransactionById=function(transactionId){
return $http.get('/api/transactions/'+transactionId).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
vm.getAllTransactions=function(){
return $http.get('/api/transactions/all').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();