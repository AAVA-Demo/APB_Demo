(function(){
'use strict';
angular.module('dashboardModule').factory('CreditCardDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var service={};
service.fetchAllCards=function(userId){
var deferred=$q.defer();
$http({
method:'GET',
url:'/api/cards',
params:{userId:userId},
headers:AuthService.getAuthHeaders()
}).then(function(response){
deferred.resolve(response.data||[]);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return service;
}]);
})();