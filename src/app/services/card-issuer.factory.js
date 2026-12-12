(function(){
'use strict';
angular.module('creditCardApp').factory('CardIssuerFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.getCardDetails=function(cardId){
var token=AuthService.getToken();
return $http({
method:'GET',
url:'/api/cards/'+cardId,
headers:{'Authorization':'Bearer '+token}
}).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
return factory;
}]);
})();