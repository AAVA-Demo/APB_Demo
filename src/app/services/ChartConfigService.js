(function(){
'use strict';
angular.module('creditCardApp').service('ChartConfigService',['CATEGORY_CONSTANTS',function(CATEGORY_CONSTANTS){
const self=this;
self.getDefaultPieConfig=function(){
return{type:'pie',options:{responsive:true,maintainAspectRatio:true,legend:{position:'bottom'},animation:{animateScale:true,animateRotate:true}}};
};
self.getDefaultBarConfig=function(){
return{type:'bar',options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]},legend:{display:false}}};
};
self.getDefaultLineConfig=function(){
return{type:'line',options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]},elements:{line:{tension:0.4}}}};
};
self.getCategoryColors=function(){
return CATEGORY_CONSTANTS.map(function(cat){return cat.color;});
};
self.getCategoryLabels=function(){
return CATEGORY_CONSTANTS.map(function(cat){return cat.name;});
};
}]);
})();