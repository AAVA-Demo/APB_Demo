(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','API_CONFIG','$q',function($http,API_CONFIG,$q){return{getCardDetails:function(){return $http.get(API_CONFIG.baseUrl+'/api/cards',{timeout:API_CONFIG.timeout}).then(function(response){return response.data.map(function(card){return new CreditCard(card);});}).catch(function(error){return $q.reject(error);});}};}]);
})();