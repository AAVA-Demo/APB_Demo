(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
self.getCardData=function(userId){
var config={headers:{'Authorization':'Bearer '+AuthService.getToken()}};
return $http.get('/api/cards?userId='+userId,config).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
self.getAllCards=function(userId){
return self.getCardData(userId);
};
}]);
})();