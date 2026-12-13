(function(){
'use strict';
angular.module('cardManagement').filter('cardFilter',[function(){
return function(cards,filterType){
if(!filterType||filterType==='')return cards;
return cards.filter(function(card){
return card.cardType===filterType||card.status===filterType;
});
};
}]);
})();