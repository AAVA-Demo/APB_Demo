(function(){
'use strict';
angular.module('creditCardApp').factory('CardStateService',['$rootScope',function($rootScope){
let selectedCard=null;
return{
selectCard:function(card){
selectedCard=card;
$rootScope.$broadcast('cardSelected',card);
},
getSelectedCard:function(){
return selectedCard;
},
clearSelection:function(){
selectedCard=null;
}
};
}]);
})();