(function(){
'use strict';
angular.module('cardsModule').factory('CardDetailFactory',['$http','$q',function($http,$q){
return{fetchCardDetail:function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
}};
}]);
})();