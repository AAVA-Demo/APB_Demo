(function(){
'use strict';
angular.module('creditCardApp').factory('DashboardApiFactory',['$http','$q',function($http,$q){
const baseUrl='/api/creditcards';
return{
getCards:function(){
return $http.get(baseUrl);
},
getCardById:function(cardId){
return $http.get(baseUrl+'/'+cardId);
}
};
}]);
})();