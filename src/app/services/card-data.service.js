(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['$http','API_CONFIG','AuthFactory','$q',function($http,API_CONFIG,AuthFactory,$q){this.fetchCards=function(){return $http.get(API_CONFIG.baseUrl+'/api/cards',{headers:{'Authorization':'Bearer '+AuthFactory.getAuthToken()},timeout:API_CONFIG.timeout}).then(function(response){return response.data.map(function(card){return new CreditCard(card);});}).catch(function(error){return $q.reject(error);});};}]);
})();