(function(){
'use strict';
angular.module('dashboard').factory('CardDataFactory',['$http','$q','$log','API_CONFIG',function($http,$q,$log,API_CONFIG){
var factory={};
factory.getAllCards=function(userId){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/cards/summary',{params:{userId:userId},timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data||[]);
},function(error){
$log.error('Error fetching card data:',error);
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();