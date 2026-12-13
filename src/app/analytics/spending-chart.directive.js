(function(){
'use strict';
angular.module('analytics').directive('spendingChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<canvas id="spendingChart" width="400" height="200"></canvas>',link:function(scope,element,attrs){
let chart=null;
scope.$watch('data',function(newData){
if(newData&&typeof Chart!=='undefined'){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
const labels=Object.keys(newData).sort();
const values=labels.map(label=>newData[label]);
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend (₹)',data:values,borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true}}}});
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}};
}]);
})();