(function(){
'use strict';
angular.module('analyticsModule').directive('trendChart',[function(){
return{restrict:'E',scope:{data:'='},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData && newData.length>0){
var labels=newData.map(function(d){return d.month;});
var values=newData.map(function(d){return d.totalSpend;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#337ab7',backgroundColor:'rgba(51,122,183,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:true,scales:{y:{beginAtZero:true}}}});
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}};
}]).directive('categoryChart',[function(){
return{restrict:'E',scope:{data:'='},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData && newData.length>0){
var labels=newData.map(function(d){return d.category;});
var values=newData.map(function(d){return d.amount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:colors}]},options:{responsive:true,maintainAspectRatio:true}});
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}};
}]);
})();