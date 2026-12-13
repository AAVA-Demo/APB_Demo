(function(){
'use strict';
angular.module('creditCardApp').factory('CardAnalyticsService',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api';
return{
getCardSpendAnalysis:function(cardId){
return $http.get(`${API_BASE}/creditcards/${cardId}/analytics`,{headers:{'Authorization':'Bearer '+AuthService.getToken()}})
.then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
}
};
}]);
})();