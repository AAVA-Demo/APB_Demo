(function(){
'use strict';
angular.module('transactionModule').factory('transactionDataFactory',['apiService','$q',function(apiService,$q){
let cachedTransactions=null;
function fetchTransactions(){
if(cachedTransactions){
const defer=$q.defer();
defer.resolve(cachedTransactions);
return defer.promise;
}
return apiService.get('/transactions').then(function(response){
cachedTransactions=response.data;
return cachedTransactions;
}).catch(function(error){
throw error;
});
}
function clearCache(){
cachedTransactions=null;
}
return{fetchTransactions:fetchTransactions,clearCache:clearCache};
}]);
})();