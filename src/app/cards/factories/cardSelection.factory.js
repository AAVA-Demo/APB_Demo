(function(){
'use strict';
angular.module('multiCardModule').factory('CardSelectionFactory',function(){
var selectedCardId=null;
return{
setSelectedCard:function(cardId){
selectedCardId=cardId;
},
getSelectedCard:function(){
return selectedCardId;
}
};
});
})();