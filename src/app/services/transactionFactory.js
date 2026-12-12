(function(){
'use strict';
angular.module('creditCardApp')
.factory('TransactionFactory',['$http','$q',function($http,$q){
var factory={};
factory.getTransactions=function(){
var deferred=$q.defer();
$http.get('/api/transactions').then(function(response){
deferred.resolve(response.data||[]);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();