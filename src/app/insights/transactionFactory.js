(function(){
'use strict';
angular.module('creditCardApp')
.factory('transactionFactory',['$http','$q','$rootScope',function($http,$q,$rootScope){
var factory={};
factory.getTransactions=function(){
return $http.get($rootScope.apiBaseUrl+'/transactions').then(function(response){
return response.data||[];
},function(error){
return $q.reject(error);
});
};
return factory;
}]);
})();