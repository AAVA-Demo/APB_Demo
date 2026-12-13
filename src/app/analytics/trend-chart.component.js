(function(){
'use strict';
angular.module('creditCardApp').component('trendChart',{
bindings:{trendData:'<'},
template:'<canvas id="trendChart" width="400" height="200"></canvas>',
controller:['$element','$timeout',function($element,$timeout){
var ctrl=this;
var chart=null;
ctrl.$onChanges=function(changes){
if(changes.trendData&&ctrl.trendData&&ctrl.trendData.length>0){
$timeout(function(){
var canvas=$element.find('canvas')[0];
var ctx=canvas.getContext('2d');
if(chart)chart.destroy();
var labels=ctrl.trendData.map(function(d){return d.month;});
var data=ctrl.trendData.map(function(d){return d.totalAmount;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'rgb(75,192,192)',fill:false}]},options:{responsive:true,maintainAspectRatio:false}});
},100);
}
};
}]
});
})();