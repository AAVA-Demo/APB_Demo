(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.fetchAllCardData=function(userId){
var token=AuthService.getToken();
return $http({
method:'GET',
url:'/api/creditcards',
headers:{'Authorization':'Bearer '+token},
params:{userId:userId}
}).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
return factory;
}]);
})();