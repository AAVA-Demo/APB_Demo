(function(){
'use strict';
angular.module('creditCardApp').filter('numberFormat',numberFormat);
function numberFormat(){
return function(input){
if(isNaN(input)||input===null||input===undefined)return input;
return input.toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');
};
}
})();